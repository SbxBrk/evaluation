
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = new Uint32Array();
FuzzerInjectionPoint(2);
let v5 = 1161621336;
FuzzerInjectionPoint(3);
class C6 {

    valueOf(a8, a9, a10) {
FuzzerInjectionPoint(5);
        function f11() {
FuzzerInjectionPoint(6);
            return a8;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
({"b":v5,"byteLength":Float64Array,"byteOffset":Uint32Array,...v2} = Uint32Array);
FuzzerInjectionPoint(11);
const v12 = new C6();
FuzzerInjectionPoint(12);
function f14() {
FuzzerInjectionPoint(13);
    try {
FuzzerInjectionPoint(14);
        C6[7] = C6;
FuzzerInjectionPoint(15);
        v12[37];
FuzzerInjectionPoint(16);
        C6.__proto__;
FuzzerInjectionPoint(17);
        try {
FuzzerInjectionPoint(18);
            v12.valueOf(37, v2);
FuzzerInjectionPoint(19);
        } catch(e18) {
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        const t20 = "name";
FuzzerInjectionPoint(22);
        t20[Int16Array] **= a;
FuzzerInjectionPoint(23);
        const v21 = [52039,554392456];
FuzzerInjectionPoint(24);
        function f22() {
FuzzerInjectionPoint(25);
            return v21;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
    } catch(e23) {
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f14();
FuzzerInjectionPoint(31);
f14();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(33);
f14();