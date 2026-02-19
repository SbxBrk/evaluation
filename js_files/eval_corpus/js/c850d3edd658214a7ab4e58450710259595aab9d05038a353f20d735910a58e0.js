
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    try { a4(); } catch (e) {}
FuzzerInjectionPoint(4);
    return Int32Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v1.toString = f2;
FuzzerInjectionPoint(7);
let v6 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(8);
try { v6.grow(v1); } catch (e) {}
FuzzerInjectionPoint(9);