function hideImage(event) {
  event.currentTarget.hidden = true;
}

// The campaign photo is shown only after it has loaded successfully
function showCampaign(event) {
  event.currentTarget.parentElement.classList.add("has-campaign");
}

function EditorialMedia({ campaign, products, className = "" }) {
  return (
    <div className={`media ${className}`}>
      <div className="media__fallback">
        {products.map((product) => (
          <img
            key={product.id}
            className="media__product"
            src={product.image}
            alt={product.title}
            onError={hideImage}
          />
        ))}
      </div>
      <img
        className="media__campaign"
        src={campaign}
        alt=""
        onLoad={showCampaign}
        onError={hideImage}
      />
    </div>
  );
}

export default EditorialMedia;
