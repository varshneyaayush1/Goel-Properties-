export function buildWhatsAppUrl(number, message) {
  const clean = String(number).replace(/\D/g, '');
  const text = encodeURIComponent(message);
  return `https://wa.me/${clean}?text=${text}`;
}

export function propertyInquiryMessage(property) {
  if (!property) {
    return `Hello Goel Property,

I am looking for a freehold flat in Rohini (Sector 1 to 37). Please share available options at fair deal prices.

Thank you!`;
  }
  const price = formatPrice(property.price);
  const sector = property.sector ? `Rohini Sector-${property.sector}` : property.location;
  return `Hello Goel Property,

I am interested in this freehold flat:
*${property.title}*
${sector}, New Delhi
Price: ${price}
Type: ${property.property_type}

Please share more details for a site visit. Thank you!`;
}

export function formatPrice(price) {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} Lakh`;
  return `₹${Number(price).toLocaleString('en-IN')}`;
}

export function formatListingPrice(property) {
  if (property?.status === 'For Rent') {
    return `₹${Number(property.price).toLocaleString('en-IN')}/mo`;
  }
  return formatPrice(property.price);
}
