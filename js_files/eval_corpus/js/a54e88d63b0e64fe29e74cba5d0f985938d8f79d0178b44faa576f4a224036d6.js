
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            super.o();
FuzzerInjectionPoint(5);
        } catch(e4) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
function f5() {
FuzzerInjectionPoint(10);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(11);
        new C0();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);
new Int16Array();
FuzzerInjectionPoint(19);
new Int32Array();
FuzzerInjectionPoint(20);
[1.2088278201895058e+308,529.041233823403,-55.063104509061986,-8.91640912300408,-259445.80789176968,-2.2250738585072014e-308,1e-15,1.0];
FuzzerInjectionPoint(21);
[Infinity,1.0,0.5880169437664038,-4.0,5.0,0.4311240952853709,-1.416302131893394,-Infinity];
FuzzerInjectionPoint(22);
[55320.88538045832,-0.2801505044326653,-5.873210240045255,1000.0,437014.7884762841,1.0,-9.10556709344495];