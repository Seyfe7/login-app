FROM ruby:3.2

WORKDIR /app

# Install dependencies
RUN apt-get update -qq && apt-get install -y nodejs postgresql-client

# Copy files
COPY Gemfile Gemfile.lock ./
RUN bundle install

COPY . .

# Start server
CMD ["rails", "server", "-b", "0.0.0.0", "-p", "3000"]