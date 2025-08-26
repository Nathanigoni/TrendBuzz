import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/SearchRounded'
import MicIcon from '@mui/icons-material/Mic'
import PlusIcon from '@mui/icons-material/AddCircleOutline'
import BellIcon from '@mui/icons-material/NotificationsNone'
import Avatar from '@mui/material/Avatar';
import '@fontsource/eagle-lake'; 
import logo from '../assets/tbimg.png'



function Nav() {

return (
<div className="h-20 w-full flex justify-between items-center px-10 border-b-2
    border-[#1F2833]
    bg-[#0B0C10]">

  <div className='flex items-center gap-4'>
    <MenuIcon style={{ fontSize: 35, color:'#66FCF1' }} />
    <img src={logo} alt="Banner" className="h-15 w-auto object-contain" />
  </div>

  <div className="flex items-center border-2 border-[#45A29E] rounded-full px-3 py-1 w-99 h-11 bg-[#1F2833]">
    <input 
      type="text" 
      placeholder="Search..." 
      className="flex-1 bg-transparent outline-none px-2 text-[#C5C6C7] placeholder-[#C5C6C7]/70"
      style={{ fontFamily: "Eagle Lake, cursive" }}
    />
    <SearchIcon className="text-[#C5C6C7] cursor-pointer hover:text-[#66FCF1] " />
    <MicIcon className="text-[#C5C6C7] cursor-pointer ml-2 hover:text-[#66FCF1]" />
  </div>

  <div className='flex items-center gap-3'> 
    <PlusIcon style={{ fontSize: 33, marginRight: 20, color:'#66FCF1' }} />
    <button 
      className='px-6 py-2 rounded-lg text-[#0B0C10] bg-[#66FCF1] hover:bg-[#45A29E]'
      style={{ fontFamily: "Eagle Lake, cursive" }}
    >
      Create
    </button>
    <BellIcon style={{ fontSize: 33, marginRight: 20, color:'#66FCF1' }} />
    <Avatar alt="User Avatar" src="https://i.pravatar.cc/300" />
  </div>

</div>

    

)
}

export default Nav