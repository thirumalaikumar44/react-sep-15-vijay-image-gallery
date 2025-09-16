import { Component, Fragment } from "react";

export class ImageGallery extends Component{
	constructor(){
		super();
		this.state	=	{
			imageGallery : [
				{
					title : "Vijay 1",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQhBibsLJW-P6dQnEeFHHJI4LeIVIsba71VaCgE8ztoN2PApXoDzkbH0gBs03_NTb6IVs&usqp=CAU"
				},
				{
					title : "Vijay 2",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKy-cwOlXlcFcNw72CpupPmIr0TLuaImlHUg&s"
				},
				{
					title : "Vijay 3",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRaiM4Fl8CrQO4reAVT2CTA1rzHen7bH421TiXs3eu3xRByouolRtuyzmmuqRiSkIMT5Q&usqp=CAU"
				},
				{
					title : "Vijay 4",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi8DCZqnVKL3FJSLL_xxkWqBSIm81E0Qq5s2XVQBj2ORWycifgYs76o09nShCSlPeZLH8&usqp=CAU"
				},
				{
					title : "Vijay 5",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBvuO7HK4JPdKCjiSe_EZsKU76qkzRwgNv0Yok4gt6zyUrGyNrk4QcMeUHAs9P4fT625c&usqp=CAU"
				},
				{
					title : "Vijay 6",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQhBibsLJW-P6dQnEeFHHJI4LeIVIsba71VaCgE8ztoN2PApXoDzkbH0gBs03_NTb6IVs&usqp=CAU"
				},
				{
					title : "Vijay 7",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKy-cwOlXlcFcNw72CpupPmIr0TLuaImlHUg&s"
				},
				{
					title : "Vijay 8",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRaiM4Fl8CrQO4reAVT2CTA1rzHen7bH421TiXs3eu3xRByouolRtuyzmmuqRiSkIMT5Q&usqp=CAU"
				},
				{
					title : "Vijay 9",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi8DCZqnVKL3FJSLL_xxkWqBSIm81E0Qq5s2XVQBj2ORWycifgYs76o09nShCSlPeZLH8&usqp=CAU"
				},
				{
					title : "Vijay 10",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBvuO7HK4JPdKCjiSe_EZsKU76qkzRwgNv0Yok4gt6zyUrGyNrk4QcMeUHAs9P4fT625c&usqp=CAU"
				},
				{
					title : "Vijay 11",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQhBibsLJW-P6dQnEeFHHJI4LeIVIsba71VaCgE8ztoN2PApXoDzkbH0gBs03_NTb6IVs&usqp=CAU"
				},
				{
					title : "Vijay 12",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKy-cwOlXlcFcNw72CpupPmIr0TLuaImlHUg&s"
				},
				{
					title : "Vijay 13",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRaiM4Fl8CrQO4reAVT2CTA1rzHen7bH421TiXs3eu3xRByouolRtuyzmmuqRiSkIMT5Q&usqp=CAU"
				},
				{
					title : "Vijay 14",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi8DCZqnVKL3FJSLL_xxkWqBSIm81E0Qq5s2XVQBj2ORWycifgYs76o09nShCSlPeZLH8&usqp=CAU"
				},
				{
					title : "Vijay 15",
					url : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBvuO7HK4JPdKCjiSe_EZsKU76qkzRwgNv0Yok4gt6zyUrGyNrk4QcMeUHAs9P4fT625c&usqp=CAU"
				}
			]
		}
	}	
	
	render(){
		 const galleryStyle = {
			display: "grid",
			gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
			gap: "20px",
			padding: "20px",
		};

		const containerStyle = {
			display: "flex",
			flexDirection: "column",
			alignItems: "center",
		};

		const captionStyle = {
			marginBottom: "8px",
			fontWeight: "bold",
			fontSize: "16px",
			color: "#333",
			textAlign: "center",
		};

		const imageStyle = {
			width: "100%",
			height: "200px",
			objectFit: "cover",
			borderRadius: "12px",
			boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
			transition: "transform 0.3s ease, boxShadow 0.3s ease",
		};
		
		return <div>
			{
				this.state.imageGallery.length !=0 ? 
				(
					<div style={galleryStyle}>
					{
						this.state.imageGallery.map(
						(value, index) => {
								const {title, url}	=	value;
								return <Fragment>
									<div key={index} style={containerStyle}>
										<p style={captionStyle}>{value.title}</p>
										<img
										src={value.url}
										alt={value.title}
										style={imageStyle}/>
									</div>
								</Fragment>
							}
						)
					}
					</div>
				)
				:
				(
					<div> No Image Found</div>
				)
			}
		</div>
	}
}