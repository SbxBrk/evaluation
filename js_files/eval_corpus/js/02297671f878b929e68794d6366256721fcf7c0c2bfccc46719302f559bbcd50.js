
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const t2 = -59783;
FuzzerInjectionPoint(4);
    t2.h = -59783;
FuzzerInjectionPoint(5);
    this.g = -59783;
FuzzerInjectionPoint(6);
    this.f = -59783;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
new F0();
FuzzerInjectionPoint(10);
new F0();
FuzzerInjectionPoint(11);
[0,-9223372036854775808,2,1,3,-1,255,14455,12588];
FuzzerInjectionPoint(12);
[14,-2,-256,65536,-8];
FuzzerInjectionPoint(13);
const v8 = [34906,998026398,256,-2,-5,27431,255,41620];
FuzzerInjectionPoint(14);
[-4294967297,-9007199254740992,16];
FuzzerInjectionPoint(15);
[957479433];
FuzzerInjectionPoint(16);
const v11 = [-791095137,22730,-1119974705,-1073741824,12,-256,10];
FuzzerInjectionPoint(17);
class C12 {

}
FuzzerInjectionPoint(19);
v11.name;
FuzzerInjectionPoint(20);
Uint16Array.from(v8);