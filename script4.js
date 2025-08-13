function showCourseDetails(course) {
    let courseDescription = '';
    
    // Define course details
    if (course === 'course1') {
        courseDescription = 'This course will teach you how to create websites using HTML, CSS, JavaScript, and more. Ideal for beginners.';
    } else if (course === 'course2') {
        courseDescription = 'Dive deep into the world of data with this course. Learn to analyze, visualize data, and build predictive models.';
    } else if (course === 'course3') {
        courseDescription = 'Master the art of visual design with tools like Photoshop, Illustrator, and Figma in this hands-on course.';
    }

    // Update the course details section
    document.getElementById('course-description').textContent = courseDescription;
    document.getElementById('course-details').style.display = 'block';
}

// Function to simulate enrolling in a course
function enrollCourse() {
    alert('You have been successfully enrolled in the course!');
}