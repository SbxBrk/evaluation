
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-2147483648,10,10000,4294967297];
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v7 = Array();
FuzzerInjectionPoint(5);
    v7.splice();
FuzzerInjectionPoint(6);
    v7[0] = v0;
FuzzerInjectionPoint(7);
    class C9 {

        constructor(a11, a12) {
FuzzerInjectionPoint(9);
            v7["getUTCHours"]();
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    return Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C15 extends f2 {

}
FuzzerInjectionPoint(16);
const v16 = new C15();
FuzzerInjectionPoint(17);
new C15();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
f2(C15, v16, f2);