// Define your api here
var productListApiUrl = 'http://127.0.0.1:5000/getProducts';
var uomListApiUrl = 'http://127.0.0.1:5000/getUOM';
var productSaveApiUrl = 'http://127.0.0.1:5000/insertProduct';
var productDeleteApiUrl = 'http://127.0.0.1:5000/deleteProduct';
var orderListApiUrl = 'http://127.0.0.1:5000/getAllOrders';
var orderSaveApiUrl = 'http://127.0.0.1:5000/insertOrder';

// For product drop in order
var productsApiUrl = 'https://fakestoreapi.com/products';

function callApi(method, url, data) {
    $.ajax({
        method: method,
        url: url,
        data: data
    }).done(function( msg ) {
        window.location.reload();
    });
}

function calculateValue() {
    var total = 0;

    $(".product-item").each(function() {
        var $itemTotalField = $(this).find('#item_total');
        var qty = parseFloat($(this).find('.product-qty').val()) || 0;
        var price = parseFloat($(this).find('#product_price').val()) || 0;

        // If item total is focused (user is editing), keep manual value
        if (!$itemTotalField.is(':focus')) {
            var itemTotal = qty * price;
            $itemTotalField.val(itemTotal.toFixed(2));
        }

        // Add current item total to grand total
        var currentItemTotal = parseFloat($itemTotalField.val()) || 0;
        total += currentItemTotal;
    });

    $("#product_grand_total").val(total.toFixed(2));
}

// Call calculateValue on quantity, price, or item total change
$(document).on("input", ".product-qty, #product_price, #item_total", function() {
    calculateValue();
});




function orderParser(order) {
    return {
        id : order.id,
        date : order.employee_name,
        orderNo : order.employee_name,
        customerName : order.employee_name,
        cost : parseInt(order.employee_salary)
    }
}

function productParser(product) {
    return {
        id : product.id,
        name : product.employee_name,
        unit : product.employee_name,
        price : product.employee_name
    }
}

function productDropParser(product) {
    return {
        id : product.id,
        name : product.title
    }
}

//To enable bootstrap tooltip globally
// $(function () {
//     $('[data-toggle="tooltip"]').tooltip()
// });