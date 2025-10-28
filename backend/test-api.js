// Simple API Test Script
// Run with: node test-api.js (make sure backend is running)

const axios = require('axios');

const API_URL = 'http://localhost:5000/api/books';

// Test data
const testBook = {
  title: "Test Book",
  author: "Test Author",
  genre: "Test Genre",
  price: 19.99,
  stock: 10,
  publishedYear: 2024
};

// Color codes for console
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

async function testAPI() {
  console.log('\n' + colors.blue + '========================================' + colors.reset);
  console.log(colors.blue + 'Testing Book Inventory API' + colors.reset);
  console.log(colors.blue + '========================================' + colors.reset + '\n');

  let createdBookId = null;

  try {
    // Test 1: Get all books
    console.log(colors.yellow + '1. Testing GET /api/books (Get all books)...' + colors.reset);
    const getAllResponse = await axios.get(API_URL);
    console.log(colors.green + `   ✓ Success! Found ${getAllResponse.data.count} books` + colors.reset);
    console.log(`   Response:`, getAllResponse.data);

    // Test 2: Create a book
    console.log('\n' + colors.yellow + '2. Testing POST /api/books (Create book)...' + colors.reset);
    const createResponse = await axios.post(API_URL, testBook);
    createdBookId = createResponse.data.data._id;
    console.log(colors.green + `   ✓ Success! Book created with ID: ${createdBookId}` + colors.reset);
    console.log(`   Response:`, createResponse.data);

    // Test 3: Get single book
    console.log('\n' + colors.yellow + '3. Testing GET /api/books/:id (Get single book)...' + colors.reset);
    const getOneResponse = await axios.get(`${API_URL}/${createdBookId}`);
    console.log(colors.green + `   ✓ Success! Retrieved book: ${getOneResponse.data.data.title}` + colors.reset);

    // Test 4: Update book
    console.log('\n' + colors.yellow + '4. Testing PUT /api/books/:id (Update book)...' + colors.reset);
    const updatedData = { ...testBook, title: "Updated Test Book", price: 24.99 };
    const updateResponse = await axios.put(`${API_URL}/${createdBookId}`, updatedData);
    console.log(colors.green + `   ✓ Success! Book updated` + colors.reset);
    console.log(`   New title: ${updateResponse.data.data.title}`);
    console.log(`   New price: $${updateResponse.data.data.price}`);

    // Test 5: Delete book
    console.log('\n' + colors.yellow + '5. Testing DELETE /api/books/:id (Delete book)...' + colors.reset);
    const deleteResponse = await axios.delete(`${API_URL}/${createdBookId}`);
    console.log(colors.green + `   ✓ Success! Book deleted` + colors.reset);

    // Final check
    console.log('\n' + colors.yellow + '6. Final verification (Get all books)...' + colors.reset);
    const finalResponse = await axios.get(API_URL);
    console.log(colors.green + `   ✓ Success! Current book count: ${finalResponse.data.count}` + colors.reset);

    console.log('\n' + colors.green + '========================================' + colors.reset);
    console.log(colors.green + '✓ All API tests passed successfully!' + colors.reset);
    console.log(colors.green + '========================================' + colors.reset + '\n');

  } catch (error) {
    console.error('\n' + colors.red + '✗ Test failed!' + colors.reset);
    if (error.response) {
      console.error(colors.red + `   Status: ${error.response.status}` + colors.reset);
      console.error(colors.red + `   Message: ${error.response.data.message || error.message}` + colors.reset);
    } else if (error.request) {
      console.error(colors.red + '   Error: Cannot connect to the server' + colors.reset);
      console.error(colors.red + '   Make sure the backend is running on http://localhost:5000' + colors.reset);
    } else {
      console.error(colors.red + `   Error: ${error.message}` + colors.reset);
    }
    console.log('\n');
    process.exit(1);
  }
}

// Run tests
console.log('\nStarting API tests...');
console.log('Make sure the backend server is running on http://localhost:5000\n');

testAPI();
