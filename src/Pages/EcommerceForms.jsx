
import React from "react";

export default function EcommerceForms() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <Header />

        <div className="grid gap-6 md:grid-cols-2">
          <UserForm />
          <CategoryForm />
          <ProductForm />
          <OrderForm />
          <CartForm />
          <WishlistForm />
          <AddressForm />
          <ReviewForm />
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white px-5 py-4 shadow">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">
          E-Commerce Forms (UI Only)
        </h1>
        <p className="text-sm text-slate-500">
          TailwindCSS · React · Schema-aligned
        </p>
      </div>
      <div className="flex gap-2">
        <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
          Preview
        </button>
        <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-slate-300">
          Export
        </button>
      </div>
    </div>
  );
}

/* 1) USER FORM */
function UserForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle title="User (Create / Edit)" subtitle="Based on User schema" />
      <form className="space-y-4">
        <div>
          <label className="form-label">Name</label>
          <input
            className="form-input"
            placeholder="John Doe"
            name="name"
            type="text"
          />
        </div>
        <div>
          <label className="form-label">Email</label>
          <input
            className="form-input"
            placeholder="john@example.com"
            name="email"
            type="email"
          />
        </div>
        <div>
          <label className="form-label">Password</label>
          <input
            className="form-input"
            placeholder="••••••••"
            name="password"
            type="password"
          />
        </div>
        <div>
          <label className="form-label">Role</label>
          <select className="form-input" name="role" defaultValue="customer">
            <option value="customer">customer</option>
            <option value="admin">admin</option>
          </select>
        </div>

        <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">
          Address
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="form-label">Street</label>
            <input className="form-input" name="street" />
          </div>
          <div>
            <label className="form-label">City</label>
            <input className="form-input" name="city" />
          </div>
          <div>
            <label className="form-label">State</label>
            <input className="form-input" name="state" />
          </div>
          <div>
            <label className="form-label">Postal Code</label>
            <input className="form-input" name="postalCode" />
          </div>
        </div>
        <div>
          <label className="form-label">Country</label>
          <input className="form-input" name="country" />
        </div>
        <div>
          <label className="form-label">Phone</label>
          <input className="form-input" name="phone" placeholder="+92..." />
        </div>
        <button type="button" className="primary-btn w-full">
          Save User
        </button>
      </form>
    </div>
  );
}

/* 2) CATEGORY FORM */
function CategoryForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle title="Category" subtitle="name, description, parent" />
      <form className="space-y-4">
        <div>
          <label className="form-label">Name *</label>
          <input className="form-input" placeholder="Electronics" name="name" />
        </div>
        <div>
          <label className="form-label">Description</label>
          <textarea
            className="form-input"
            rows={2}
            placeholder="Used for..."
            name="description"
          />
        </div>
        <div>
          <label className="form-label">Parent Category</label>
          <select className="form-input" name="parentCategory">
            <option value="">None</option>
            <option value="catId1">Electronics</option>
            <option value="catId2">Clothing</option>
          </select>
        </div>
        <button type="button" className="primary-btn w-full">
          Save Category
        </button>
      </form>
    </div>
  );
}

/* 3) PRODUCT FORM */
function ProductForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm md:col-span-2">
      <FormTitle title="Product" subtitle="Based on Product schema" />
      <form className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div>
            <label className="form-label">Product Name *</label>
            <input className="form-input" name="name" placeholder="iPhone 15" />
          </div>
          <div>
            <label className="form-label">Description</label>
            <textarea
              className="form-input"
              rows={3}
              name="description"
              placeholder="Product description"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="form-label">Price *</label>
              <input className="form-input" name="price" type="number" />
            </div>
            <div>
              <label className="form-label">Category (text)</label>
              <input
                className="form-input"
                name="category"
                placeholder="electronics"
              />
            </div>
            <div>
              <label className="form-label">Brand</label>
              <input className="form-input" name="brand" placeholder="Apple" />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="form-label">Stock</label>
              <input className="form-input" name="stock" type="number" />
            </div>
            <div>
              <label className="form-label">Category Ref (id)</label>
              <input
                className="form-input"
                name="categoryRef"
                placeholder="ObjectId..."
              />
            </div>
            <div>
              <label className="form-label">Average Rating</label>
              <input
                className="form-input"
                name="averageRating"
                type="number"
                step="0.1"
              />
            </div>
          </div>
        </div>
        <div className="space-y-4 bg-slate-50 p-4 rounded-lg border border-slate-100">
          <p className="text-sm font-medium text-slate-700">Images</p>
          <div className="space-y-2">
            <input
              className="form-input"
              name="image1"
              placeholder="https://..."
            />
            <input
              className="form-input"
              name="image2"
              placeholder="https://..."
            />
            <input
              className="form-input"
              name="image3"
              placeholder="https://..."
            />
          </div>
          <p className="text-xs text-slate-400">
            You can add more images later via media manager.
          </p>
          <button type="button" className="secondary-btn w-full">
            Upload Image
          </button>
        </div>
        <div className="lg:col-span-3 flex justify-end gap-2">
          <button type="button" className="secondary-btn">
            Reset
          </button>
          <button type="button" className="primary-btn">
            Save Product
          </button>
        </div>
      </form>
    </div>
  );
}

/* 4) ORDER FORM */
function OrderForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle title="Order (UI)" subtitle="user, items, totals" />
      <form className="space-y-4">
        <div>
          <label className="form-label">User ID</label>
          <input
            className="form-input"
            name="user"
            placeholder="ObjectId of User"
          />
        </div>
        <div className="rounded-lg border border-slate-200 p-3 space-y-3">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
            Order Items
          </p>
          <div className="grid gap-2 md:grid-cols-3">
            <input
              className="form-input"
              placeholder="ProductId"
              name="items[0].product"
            />
            <input
              className="form-input"
              placeholder="Qty"
              type="number"
              name="items[0].quantity"
            />
            <input
              className="form-input"
              placeholder="Price"
              type="number"
              name="items[0].price"
            />
          </div>
          <div className="grid gap-2 md:grid-cols-3">
            <input
              className="form-input"
              placeholder="ProductId"
              name="items[1].product"
            />
            <input
              className="form-input"
              placeholder="Qty"
              type="number"
              name="items[1].quantity"
            />
            <input
              className="form-input"
              placeholder="Price"
              type="number"
              name="items[1].price"
            />
          </div>
          <button type="button" className="secondary-btn w-full">
            + Add Item
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="form-label">Items Price</label>
            <input className="form-input" type="number" name="itemsPrice" />
          </div>
          <div>
            <label className="form-label">Tax Price</label>
            <input className="form-input" type="number" name="taxPrice" />
          </div>
          <div>
            <label className="form-label">Shipping Price</label>
            <input className="form-input" type="number" name="shippingPrice" />
          </div>
          <div>
            <label className="form-label">Total</label>
            <input className="form-input" type="number" name="totalPrice" />
          </div>
        </div>
        <div>
          <label className="form-label">Status</label>
          <select className="form-input" name="status">
            <option value="pending">pending</option>
            <option value="processing">processing</option>
            <option value="shipped">shipped</option>
          </select>
        </div>
        <button type="button" className="primary-btn w-full">
          Save Order
        </button>
      </form>
    </div>
  );
}

/* 5) CART FORM */
function CartForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle title="Cart (UI)" subtitle="user + items" />
      <form className="space-y-4">
        <div>
          <label className="form-label">User</label>
          <input
            className="form-input"
            name="user"
            placeholder="ObjectId of User"
          />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
            Cart Items
          </p>
          <div className="grid gap-2 md:grid-cols-3">
            <input
              className="form-input"
              name="items[0].product"
              placeholder="ProductId"
            />
            <input
              className="form-input"
              name="items[0].quantity"
              type="number"
              defaultValue={1}
            />
            <button type="button" className="secondary-btn">
              Remove
            </button>
          </div>
        </div>
        <div>
          <label className="form-label">Updated At</label>
          <input
            className="form-input"
            name="updatedAt"
            type="datetime-local"
          />
        </div>
        <button type="button" className="primary-btn w-full">
          Save Cart
        </button>
      </form>
    </div>
  );
}

/* 6) WISHLIST FORM */
function WishlistForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle title="Wishlist" subtitle="user + product ids" />
      <form className="space-y-4">
        <div>
          <label className="form-label">User</label>
          <input className="form-input" name="user" placeholder="UserId" />
        </div>
        <div className="space-y-2">
          <label className="form-label">Products</label>
          <input
            className="form-input"
            name="products[0]"
            placeholder="ProductId #1"
          />
          <input
            className="form-input"
            name="products[1]"
            placeholder="ProductId #2"
          />
        </div>
        <button type="button" className="primary-btn w-full">
          Save Wishlist
        </button>
      </form>
    </div>
  );
}

/* 7) ADDRESS FORM */
function AddressForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle title="Address" subtitle="extra addresses for user" />
      <form className="space-y-4">
        <div>
          <label className="form-label">User</label>
          <input className="form-input" name="user" placeholder="UserId" />
        </div>
        <div>
          <label className="form-label">Label</label>
          <input className="form-input" name="label" placeholder="Home" />
        </div>
        <div>
          <label className="form-label">Street</label>
          <input className="form-input" name="street" />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="form-label">City</label>
            <input className="form-input" name="city" />
          </div>
          <div>
            <label className="form-label">State</label>
            <input className="form-input" name="state" />
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="form-label">Postal Code</label>
            <input className="form-input" name="postalCode" />
          </div>
          <div>
            <label className="form-label">Country</label>
            <input className="form-input" name="country" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input id="isDefault" type="checkbox" className="h-4 w-4" />
          <label htmlFor="isDefault" className="text-sm text-slate-600">
            Set as default
          </label>
        </div>
        <button type="button" className="primary-btn w-full">
          Save Address
        </button>
      </form>
    </div>
  );
}

/* 8) REVIEW FORM */
function ReviewForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle title="Review / Rating" subtitle="linked to product + user" />
      <form className="space-y-4">
        <div>
          <label className="form-label">Product</label>
          <input className="form-input" name="product" placeholder="ProductId" />
        </div>
        <div>
          <label className="form-label">User</label>
          <input className="form-input" name="user" placeholder="UserId" />
        </div>
        <div>
          <label className="form-label">Rating</label>
          <select className="form-input" name="rating" defaultValue="5">
            <option value="5">5 - Excellent</option>
            <option value="4">4 - Good</option>
            <option value="3">3 - Ok</option>
            <option value="2">2 - Poor</option>
            <option value="1">1 - Bad</option>
          </select>
        </div>
        <div>
          <label className="form-label">Comment</label>
          <textarea
            className="form-input"
            name="comment"
            rows={3}
            placeholder="Your thoughts..."
          />
        </div>
        <button type="button" className="primary-btn w-full">
          Submit Review
        </button>
      </form>
    </div>
  );
}

/* small shared components */
function FormTitle({ title, subtitle }) {
  return (
    <div className="mb-4">
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      {subtitle ? (
        <p className="text-xs text-slate-500">{subtitle}</p>
      ) : null}
    </div>
  );
}
