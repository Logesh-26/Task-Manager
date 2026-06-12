$(document).ready(function () {
    //Add a Task to the list
    $('#addTask').click(function () {
        var task = $('#taskInput').val();
        if (task) {
            //Append list item to the list
            $('#taskList').append('<li><span class="taskText">' + task + '</span><span class="editButton">Edit</span><span class="removeButton">Remove</span></li>')
            $('#taskInput').val('');
        }
    })
    //Highlight Input field on focus
    $('#taskInput').focus(function () {
        $(this).addClass('highlight')
    })
    
    //Remove highlight from input on blur
    $('#taskInput').blur(function () {
        $(this).removeClass('highlight')
    })

    //mark the task as completed
    $('#taskList').on('click', '.taskText', function () {
        $(this).toggleClass('completed')
    })

    //Remove task from the list
    $('#taskList').on('click', '.removeButton', function () {
        $(this).parent().remove();
    })

    //Edit task text
    $('#taskList').on('click', '.editButton', function () {
        var $taskText = $(this).siblings('.taskText')    //$taskText is an jquery object and it is reusable
        var currentText = $taskText.text()
        var newText = prompt('Edit Task:', currentText);
        if (newText) {
            $taskText.text(newText);
        }
    })

    //Event on mouseenter
    $('#taskList').on('mouseenter', '.taskText', function () {
        $(this).css('cursor', 'pointer');
    })
})