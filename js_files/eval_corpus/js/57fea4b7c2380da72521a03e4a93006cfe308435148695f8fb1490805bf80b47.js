
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1243464897,2138874295,-162280169,14];
FuzzerInjectionPoint(2);
[-12,-9007199254740990,56609];
FuzzerInjectionPoint(3);
let v2 = [7,1673692864];
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C4 {

    static {
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
v2 **= v0;
FuzzerInjectionPoint(11);
function f8() {
FuzzerInjectionPoint(12);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(13);
        try { Array(v2); } catch (e) {}
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f8;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const t16 = f8();
FuzzerInjectionPoint(18);
t16();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(20);
f8();