// Smålandsby som Mac-app: samma skal som på iPhone.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
  smalandsby_lib::run();
}
