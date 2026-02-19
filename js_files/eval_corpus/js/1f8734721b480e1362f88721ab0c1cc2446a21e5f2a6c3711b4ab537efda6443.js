
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        C2[37];
FuzzerInjectionPoint(6);
        C2.__proto__;
FuzzerInjectionPoint(7);
        const v9 = [-1.0,0.2337507382820223,1000000000000.0,1.6738215695706143e+308];
FuzzerInjectionPoint(8);
        const v10 = [-2099546332,-65536,536870912,9007199254740991,-9007199254740992,56568];
FuzzerInjectionPoint(9);
        const v11 = /(sa\sc)/v;
FuzzerInjectionPoint(10);
        function f12(a13, a14) {
FuzzerInjectionPoint(11);
            const v15 = { 4294967295: v9, h: v10 };
FuzzerInjectionPoint(12);
            v11.sticky = a14;
FuzzerInjectionPoint(13);
            return a13;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        const t14 = "name";
FuzzerInjectionPoint(16);
        t14[Int16Array] **= a;
FuzzerInjectionPoint(17);
        const v16 = [52039,554392456];
FuzzerInjectionPoint(18);
        function f17() {
FuzzerInjectionPoint(19);
            return v16;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
    } catch(e18) {
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return 37;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f4();
FuzzerInjectionPoint(26);
f4();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(28);
Int32Array.constructor = f4;
FuzzerInjectionPoint(29);
const t28 = Int32Array.constructor;
FuzzerInjectionPoint(30);
t28();