
const menuBtn=document.querySelector(".MenuBtn")
const navigation=document.querySelector(".NavigationMainDiv")
const CloseNav=document.querySelector(".CloseNavBtn")

menuBtn.addEventListener('click',function(){
    navigation.style.transform="translateX(0)"
    document.body.style.overflowY="hidden";
})

CloseNav.addEventListener('click',()=>{
    navigation.style.transform="translateX(-100%)"
     document.body.style.overflowY="auto";
})

const NavLinks=document.querySelectorAll(".NavLink")
NavLinks.forEach((link)=>{
    link.addEventListener('click',()=>{
        navigation.style.transform="translateX(-100%)"
        document.body.style.overflowY="auto";
    })
})