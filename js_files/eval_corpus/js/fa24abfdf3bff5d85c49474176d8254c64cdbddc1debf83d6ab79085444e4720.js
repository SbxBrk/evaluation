
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
const v3 = new C2();
FuzzerInjectionPoint(4);
const v4 = new C2();
FuzzerInjectionPoint(5);
new C2();
FuzzerInjectionPoint(6);
class C6 extends C2 {

    b = v4;

}
FuzzerInjectionPoint(9);
const v7 = new C6();
FuzzerInjectionPoint(10);
new C6();
FuzzerInjectionPoint(11);
new C6();
FuzzerInjectionPoint(12);
const v10 = ["find",v4];
FuzzerInjectionPoint(13);
[[v4,"find",v10,v3],v7,"find",v10,v4];
FuzzerInjectionPoint(14);
class C16 {

}
FuzzerInjectionPoint(16);
const v17 = new C16();
FuzzerInjectionPoint(17);
try { v17(); } catch (e) {}
FuzzerInjectionPoint(18);
new C16();
FuzzerInjectionPoint(19);
const t18 = "xh2k";
FuzzerInjectionPoint(20);
t18[1] = "xh2k";
FuzzerInjectionPoint(21);
const v23 = /w6/dvgi;
FuzzerInjectionPoint(22);
v23.lastIndex;
FuzzerInjectionPoint(23);
v23.sticky = v23;
FuzzerInjectionPoint(24);
/(?<=a)/mudsy;
FuzzerInjectionPoint(25);
/h[xyz]f+/musy;
FuzzerInjectionPoint(26);
Int16Array.of();
FuzzerInjectionPoint(27);
const v30 = /\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(28);
v30.lastIndex = v30;
FuzzerInjectionPoint(29);
try { ("dUmZZ").entries(); } catch (e) {}
FuzzerInjectionPoint(30);
Array();
FuzzerInjectionPoint(31);
const v35 = Array();
FuzzerInjectionPoint(32);
let v36;
FuzzerInjectionPoint(33);
try { v36 = v35.findLast(); } catch (e) {}
FuzzerInjectionPoint(34);
function f38() {
FuzzerInjectionPoint(35);
    let v39 = -163530867;
FuzzerInjectionPoint(36);
    v39--;
FuzzerInjectionPoint(37);
    function f41(a42) {
FuzzerInjectionPoint(38);
        const t37 = [1.2644270991762465e+308,-1.0,-2.0,-8.49944865618524e+307,-2.3193945613755566e+307,0.33603133448768363,2.0];
FuzzerInjectionPoint(39);
        t37.length = 1;
FuzzerInjectionPoint(40);
        const t39 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(41);
        t39[102] = 4.026631137069517e+307;
FuzzerInjectionPoint(42);
        a42 ?? a42;
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    function f48(a49, a50, a51) {
FuzzerInjectionPoint(45);
        a49 ?? a49;
FuzzerInjectionPoint(46);
        a51 ?? a51;
FuzzerInjectionPoint(47);
        a49 ?? a49;
FuzzerInjectionPoint(48);
        a51 ?? a51;
FuzzerInjectionPoint(49);
        23588 ** 23588;
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    f48(0.6605149937330983, v36, f48);
FuzzerInjectionPoint(52);
    v35 ?? v35;
FuzzerInjectionPoint(53);
    class C60 {

        [v17] = f48;

        [0.6605149937330983];

        #c = 512;

        31;

        209 = f41;

        static [Float32Array] = f38;

    }
FuzzerInjectionPoint(61);
    f41 ?? f41;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
f38();
FuzzerInjectionPoint(64);
f38();
FuzzerInjectionPoint(65);
%OptimizeMaglevOnNextCall(f38);
FuzzerInjectionPoint(66);
const v64 = f38();
FuzzerInjectionPoint(67);
v64 ?? v64;
FuzzerInjectionPoint(68);
const v69 = [-2.220446049250313e-16];
FuzzerInjectionPoint(69);
const v72 = {};
FuzzerInjectionPoint(70);
v72.f = undefined;
FuzzerInjectionPoint(71);
v72.b = -1353212514n;
FuzzerInjectionPoint(72);
v72.d = 9007199254740991n;
FuzzerInjectionPoint(73);
const v73 = {};
FuzzerInjectionPoint(74);
v73.b = -1353212514n;
FuzzerInjectionPoint(75);
v73.c = v69;