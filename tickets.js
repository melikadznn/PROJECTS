document.addEventListener('DOMContentLoaded', () => {
  const maxTickets = 4;

  // Select all pricing cards
  const pricingCards = document.querySelectorAll('.pricing-card');

  pricingCards.forEach(card => {
    const container = card.querySelector('.add-to-cart-container');
    if (!container) return; // Skip if no cart controls

    const minusBtn = container.querySelector('.cart-btn.minus');
    const plusBtn = container.querySelector('.cart-btn.plus');
    const itemCountElement = container.querySelector('.item-count');
    const priceElement = card.querySelector('.pricing-price'); // Base price (static)
    const buttonElement = card.querySelector('.pricing-button'); // Button (dynamic total)

    // Get the base price (remove $ sign, convert to number)
    const basePrice = parseFloat(priceElement.innerText.replace('$', '')) || 0;

    // Ticket count state
    let ticketCount = parseInt(itemCountElement.innerText);

    // Function to update display
    const updateDisplay = () => {
      itemCountElement.innerText = ticketCount;

      if (basePrice === 0) {
        // Free Pass case → always $0
        buttonElement.innerText = "Total Price: $0";
      } else {
        const totalPrice = basePrice * ticketCount;
        buttonElement.innerText = ticketCount > 0 ? `Total price: $${totalPrice}` : "Total Price: $0";
      }
    };

    // Plus button
    plusBtn.addEventListener('click', () => {
      if (ticketCount < maxTickets) {
        ticketCount++;
        updateDisplay();
      } else {
        alert(`You can only buy up to ${maxTickets} tickets for this pass.`);
      }
    });

    // Minus button
    minusBtn.addEventListener('click', () => {
      if (ticketCount > 0) {
        ticketCount--;
        updateDisplay();
      }
    });

    // Initialize display
    updateDisplay();
  });
});
