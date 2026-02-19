
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [12,512,1,-21186679,-11,64,5];
FuzzerInjectionPoint(2);
class C2 extends Map {

}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    a4[16] = 10;
FuzzerInjectionPoint(6);
    return v0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(10);
        this.e(C2);
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
    }

    e = f3;

}
FuzzerInjectionPoint(15);
const v12 = new C7(Map, f3);
FuzzerInjectionPoint(16);
v12.e(v0);
FuzzerInjectionPoint(17);
const v14 = new C7();
FuzzerInjectionPoint(18);
const t17 = v14.constructor;
FuzzerInjectionPoint(19);
new t17();