var c = document.getElementById("myCanvas");
        var ctx = c.getContext("2d");

       

        ctx.beginPath();
        ctx.arc(300, 150, 120, 0, 2 * Math.PI);
        ctx.fillStyle = "yellow";
        ctx.fill();
        ctx.stroke();
       
        
        ctx.beginPath();
        ctx.arc(255, 115, 15, 0, 2 * Math.PI);
        ctx.fillStyle = "black";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(345, 115, 15, 0, 2 * Math.PI);
        ctx.fillStyle = "black";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(300, 160, 70, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.lineWidth = 10;
        ctx.stroke();