
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2(a3, a4) {
FuzzerInjectionPoint(4);
        return 128;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v6 = f2.constructor;
FuzzerInjectionPoint(7);
    try { v6(v0); } catch (e) {}
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f8(a9) {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(v0, "toString", { enumerable: true, get: f1, set: f8 });
FuzzerInjectionPoint(13);
let v10 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(14);
v10.grow(v0);
FuzzerInjectionPoint(15);