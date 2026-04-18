class User < ApplicationRecord
  has_secure_password   # adds password=, authenticate()
  validates :email, presence: true, uniqueness: true
end