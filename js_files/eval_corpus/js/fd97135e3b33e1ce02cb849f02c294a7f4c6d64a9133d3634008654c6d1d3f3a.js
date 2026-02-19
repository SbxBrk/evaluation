
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Int16Array(66);
FuzzerInjectionPoint(3);
    return v6.indexOf(-9007199254740990);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(6);
v8.toString = f1;
FuzzerInjectionPoint(7);
let v9 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(8);
try { v9.grow(v8); } catch (e) {}
FuzzerInjectionPoint(9);
const v12 = Symbol.description;
FuzzerInjectionPoint(10);
class C13 {

}
FuzzerInjectionPoint(12);
const v14 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(13);
v14[9] = v12;
FuzzerInjectionPoint(14);
const v17 = new Proxy(v14, {});
FuzzerInjectionPoint(15);
v17.unshift(C13);