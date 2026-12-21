export const checkoutImageId = "trace-checkout-capture";
export function makeCheckoutCapture() {
  const canvas = document.createElement("canvas");
  canvas.width = 992;
  canvas.height = 662;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Unable to render the checkout example.");
  ctx.scale(2, 2);
  const box = (
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    fill: string,
    stroke?: string,
  ) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  };
  const text = (
    copy: string,
    x: number,
    y: number,
    size: number,
    color: string,
    weight = 500,
  ) => {
    ctx.font = weight + " " + size + "px Arial, sans-serif";
    ctx.fillStyle = color;
    ctx.fillText(copy, x, y);
  };
  box(0.5, 0.5, 495, 330, 12, "#ffffff", "#d4d4d4");
  box(1, 1, 494, 39, 10, "#f7f7f7");
  box(1, 33, 494, 10, 0, "#f7f7f7");
  const dots = ["#ababab", "#c6c6c6", "#d9d9d9"];
  dots.forEach((color, i) => box(16 + i * 12, 18, 6, 6, 3, color));
  box(148, 10, 200, 23, 6, "#ebebeb");
  text("fieldwork.example / checkout", 177, 25, 11, "#5c5c5c");
  text("fieldwork.", 22, 69, 19, "#212121", 740);
  text("SECURE CHECKOUT", 355, 67, 10, "#5b5b5b", 700);
  box(22, 82, 452, 1, 0, "#e8e8e8");
  text("Checkout", 22, 116, 26, "#1e1e1e", 740);
  text("Contact information", 23, 148, 13, "#2d2d2d", 700);
  box(22, 158, 231, 32, 6, "#f9f9f9", "#d7d7d7");
  text("Email address", 33, 178, 12, "#5e5e5e");
  text("Delivery address", 23, 213, 13, "#2d2d2d", 700);
  box(22, 224, 231, 32, 6, "#f9f9f9", "#d7d7d7");
  text("Street address", 33, 244, 12, "#5e5e5e");
  box(278, 103, 196, 153, 8, "#f1f1f1", "#dbdbdb");
  text("Order summary", 293, 126, 14, "#2d2d2d", 700);
  text("Everyday tote", 293, 151, 12, "#595959");
  text("$48.00", 423, 151, 12, "#595959");
  text("Shipping", 293, 173, 12, "#595959");
  text("$6.00", 429, 173, 12, "#595959");
  box(293, 185, 165, 1, 0, "#d9d9d9");
  text("Total", 293, 207, 13, "#2d2d2d", 700);
  text("$54.00", 421, 207, 13, "#2d2d2d", 700);
  box(22, 274, 231, 34, 6, "#464646");
  text("Continue to payment", 70, 296, 13, "#ffffff", 700);
  return {
    id: checkoutImageId,
    created: Date.now(),
    mimeType: "image/png" as const,
    dataURL: canvas.toDataURL("image/png"),
  };
}
