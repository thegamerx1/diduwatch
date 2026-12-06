import{o as e}from"./iD_pzXQP.js";import"./DYrviY11.js";var t=class extends Error{errors;original;constructor(e){super(`Query failed`),this.errors=e.errors.map(e=>e.message),this.original=e}};async function n(e,t){let n=await a(e,`
	query ($id: Int!) {
		User(id: $id) {
			id
			name
			avatar {
				medium
			}
		}
	}
	`,{id:t});return{id:n.data.User.id,name:n.data.User.name,avatar:n.data.User.avatar.medium}}async function r(e,t){let n=await a(e,`
	query ($user: Int!) {
		User(id: $user) {
			favourites {
				anime {
					nodes {
						id
					}
				}
			}
		}
		MediaListCollection(userId: $user, type: ANIME) {
			lists {
				entries {
					mediaId
					status
					completedAt {
						year
						month
						day
					}
				}
			}
		}
	}`,{user:t}),r=n.data.User.favourites.anime.nodes.map(e=>e.id);return n.data.MediaListCollection.lists.flatMap(e=>e.entries.map(e=>({isFav:r.includes(e.mediaId),id:e.mediaId,status:e.status,completed:e.completedAt.year?new Date(e.completedAt.year,e.completedAt.month-1,e.completedAt.day):null})))}async function*i(e,t){let n=e=>e.Page.media.map(e=>({id:e.id,title:e.title.userPreferred,status:e.status,start:e.startDate,averageScore:e.averageScore,episodes:e.episodes,cover:e.coverImage.large,banner:e.bannerImage,relations:e.relations.edges.map(e=>({id:e.node.id,title:e.node.title.userPreferred,status:e.node.status,start:e.node.startDate,averageScore:e.node.averageScore,episodes:e.node.episodes,cover:e.node.coverImage.large,banner:e.node.bannerImage,relationType:e.relationType}))})),r=Math.max(1,Math.ceil(t.length/50)),i=!0,o=1;for(;i;){let s=await a(e,`
	query ($page: Int!, $ids: [Int!]) {
		Page(page: $page, perPage: 50) {
		  pageInfo {
			 hasNextPage
		  }
		  media(id_in: $ids, type: ANIME) {
			 id
			 title {
				userPreferred
			 }
			 coverImage {
				large
			 }
			 bannerImage
			 episodes
			 status
			 averageScore
			 startDate {
				year
				month
				day
			 }
			 relations {
				edges {
				  node {
					 id
					 title {
						userPreferred
					 }
					 coverImage {
						large
					 }
					 bannerImage
					 episodes
					 status
					 averageScore
					 startDate {
						year
						month
						day
					 }
				  }
				  relationType
				}
			 }
		  }
		}
	 }`,{page:o,ids:t});i=s.data.Page.pageInfo.hasNextPage,yield{animes:n(s.data),progress:Math.min(o,r)/r*100},o++}}async function a(e,n,r={}){let i={method:`POST`,headers:{Authorization:`Bearer `+e,"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify({variables:r,query:n})},a=await fetch(`https://graphql.anilist.co`,i);if(a.ok){let e=await a.json();if(e?.errors?.length>0)throw new t(e);return e}{let e=await a.json();throw console.log(e.errors),new t(e)}}var o=e=>`https://anilist.co/api/v2/oauth/authorize?client_id=${e}&response_type=token`,s=e({list:[],favourites:[]}),c=`diduwatch:login`,l={userid:NaN,token:``,valid:!1};function u(){try{return JSON.parse(localStorage.getItem(c)??`null`)??l}catch{return l}}var d=e(u());d.subscribe(e=>{e.valid?localStorage.setItem(c,JSON.stringify(e)):localStorage.removeItem(c)});async function f(e,t){let i=await n(e,t),a=await r(e,i.id);s.set({user:i,list:a,favourites:a.filter(e=>e.isFav).map(e=>e.id)})}var p=o(`8951`);export{t as a,p as i,s as n,i as o,f as r,d as t};