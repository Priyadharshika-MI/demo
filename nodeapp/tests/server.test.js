const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../index');
const Book = require('../models/Book');
const Review = require('../models/Review');

describe('Book and Review API Tests', () => {
    let testBook;

    beforeEach(async () => {
        await Review.deleteMany({});
        await Book.deleteMany({});

        testBook = await Book.create({
            title: 'Test Book',
            author: 'Author A',
            genre: 'Fiction',
            description: 'Description A'
        });
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    // Test 1: Context loads
    test('backend_context_should_load_models_properly', () => {
        expect(Book).toBeDefined();
        expect(Review).toBeDefined();
    });

    // Test 2: Repository save & find
    test('backend_book_should_save_and_find_in_database', async () => {
        const book = await Book.create({
            title: 'Repo Book',
            author: 'Author B',
            genre: 'Drama',
            description: 'Desc B'
        });

        const books = await Book.find();
        const foundBook = books.find(b => b.title === 'Repo Book');
        expect(foundBook).toBeDefined();
        expect(foundBook.title).toBe('Repo Book');
    });

    // Test 3: Service layer save book (using controller)
    test('backend_book_should_be_saved_through_service', async () => {
        const book = {
            title: 'Service Book',
            author: 'Author C',
            genre: 'Horror',
            description: 'Desc C'
        };

        await request(app)
            .post('/books')
            .send(book)
            .expect(201);

        const books = await Book.find();
        const foundBook = books.find(b => b.title === 'Service Book');
        expect(foundBook).toBeDefined();
    });

    // Test 4: Get all books endpoint
    test('backend_getallbooks_should_return_books_with_200_status', async () => {
        const response = await request(app)
            .get('/books')
            .expect(200);

        expect(Array.isArray(response.body)).toBe(true);
        expect(response.headers['content-type']).toMatch(/json/);
    });

    // Test 5: Post new book endpoint
    test('backend_postbook_should_add_book_and_return_200_status', async () => {
        const book = {
            title: 'Posted Book',
            author: 'Author D',
            genre: 'Sci-fi',
            description: 'Desc D'
        };

        const response = await request(app)
            .post('/books')
            .send(book)
            .expect(201);

        expect(response.body.title).toBe('Posted Book');

        const books = await Book.find();
        const foundBook = books.find(b => b.title === 'Posted Book');
        expect(foundBook).toBeDefined();
    });

    // Test 6: Add review repository & service
    test('backend_review_should_save_through_repository_and_service', async () => {
        const review = {
            bookId: testBook._id,
            reviewText: 'Nice book',
            rating: 5
        };

        await request(app)
            .post('/reviews')
            .send(review)
            .expect(201);

        const reviews = await Review.find({ bookId: testBook._id });
        expect(reviews).toHaveLength(1);
    });

    // Test 7: Get reviews by bookId endpoint
    test('backend_getreviews_should_return_reviews_by_bookid_with_200_status', async () => {
        await Review.create({
            bookId: testBook._id,
            reviewText: 'Great book',
            rating: 4
        });

        const response = await request(app)
            .get(`/reviews?bookId=${testBook._id}`)
            .expect(200);

        expect(response.body[0].reviewText).toBe('Great book');
    });

    // Test 8: Post review endpoint
    test('backend_postreview_should_add_review_and_return_201_status', async () => {
        const review = {
            bookId: testBook._id,
            reviewText: 'Awesome',
            rating: 5
        };

        const response = await request(app)
            .post('/reviews')
            .send(review)
            .expect(201);

        expect(response.body.reviewText).toBe('Awesome');

        const reviews = await Review.find({ bookId: testBook._id });
        expect(reviews).toHaveLength(1);
    });

    // Test 9: Average rating calculation
    test('backend_avgrating_should_be_calculated_correctly', async () => {
        await Review.create({
            bookId: testBook._id,
            reviewText: 'Good',
            rating: 4
        });

        await Review.create({
            bookId: testBook._id,
            reviewText: 'Excellent',
            rating: 5
        });

        const response = await request(app)
            .get('/books')
            .expect(200);

        expect(response.body[0].description).toContain('Avg Rating: 4.50');
    });

    // Test 10: Empty books list
    test('backend_getallbooks_should_return_empty_array_when_no_books', async () => {
        await Book.deleteMany({});

        const response = await request(app)
            .get('/books')
            .expect(200);

        expect(response.body).toEqual([]);
    });
});