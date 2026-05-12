$(document).ready(function () {
  let cart = [];

  function formatPrice(price) {
    return price.toLocaleString("vi-VN") + "đ";
  }

  function renderProducts(data) {
    $("#product-list").empty();

    if (data.length === 0) {
      $("#product-list").html("<p>Không tìm thấy sản phẩm.</p>");
      return;
    }

    data.forEach(function (product) {
      $("#product-list").append(`
        <div class="product-card">
          <img src="${product.image}" alt="${product.name}">
          <div class="product-info">
            <h3>${product.name}</h3>
            <p class="category">${product.category}</p>
            <p class="price">${formatPrice(product.price)}</p>
            <button class="add-cart" data-id="${product.id}">
              Thêm vào giỏ
            </button>
          </div>
        </div>
      `);
    });
  }

  function renderCart() {
    $("#cart-items").empty();

    if (cart.length === 0) {
      $("#cart-items").html('<p class="empty-message">Giỏ hàng đang trống.</p>');
    } else {
      cart.forEach(function (item, index) {
        $("#cart-items").append(`
          <div class="cart-item">
            <div>
              <strong>${item.name}</strong>
              <p>${formatPrice(item.price)}</p>
            </div>
            <button class="remove-item" data-index="${index}">Xóa</button>
          </div>
        `);
      });
    }

    $("#cart-count").text(cart.length);

    const total = cart.reduce(function (sum, item) {
      return sum + item.price;
    }, 0);

    $("#cart-total").text(formatPrice(total));
  }

  function filterProducts() {
    const keyword = $("#search").val().toLowerCase();
    const category = $("#category-filter").val();

    const filtered = products.filter(function (product) {
      const matchName = product.name.toLowerCase().includes(keyword);
      const matchCategory = category === "all" || product.category === category;

      return matchName && matchCategory;
    });

    renderProducts(filtered);
  }

  renderProducts(products);
  renderCart();

  $("#search").on("input", filterProducts);

  $("#category-filter").on("change", filterProducts);

  $(document).on("click", ".add-cart", function () {
    const id = Number($(this).data("id"));

    const product = products.find(function (item) {
      return item.id === id;
    });

    if (product) {
      cart.push(product);
      renderCart();
    }
  });

  $(document).on("click", ".remove-item", function () {
    const index = Number($(this).data("index"));
    cart.splice(index, 1);
    renderCart();
  });

  $("#open-cart").click(function () {
    $("#cart-panel").addClass("active");
    $("#overlay").addClass("active");
  });

  $("#close-cart, #overlay").click(function () {
    $("#cart-panel").removeClass("active");
    $("#overlay").removeClass("active");
  });

  $("#scroll-products").click(function () {
    $("html, body").animate(
      {
        scrollTop: $("#products").offset().top - 80
      },
      600
    );
  });
});