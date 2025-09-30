SELECT * FROM gs.order_details;



ALTER TABLE gs.order_details
DROP PRIMARY KEY,
ADD PRIMARY KEY (order_id, product_id);
ALTER TABLE gs.order_details DROP FOREIGN KEY orderid;
ALTER TABLE gs.order_details
ADD CONSTRAINT orderid
FOREIGN KEY (order_id) REFERENCES orders(order_id)
ON DELETE CASCADE
ON UPDATE CASCADE;
