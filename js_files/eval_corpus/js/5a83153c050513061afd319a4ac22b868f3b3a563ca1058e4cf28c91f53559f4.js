
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v5 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
    function f6(a7, a8) {
FuzzerInjectionPoint(5);
        return Array.fromAsync().then(Uint8Array, Array);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v5[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(8);
    class C15 extends Set {

        [v5] = v5;

    }
FuzzerInjectionPoint(11);
    return a2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v0.toString = f1;
FuzzerInjectionPoint(14);
let v16 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(15);
try { v16.grow(v0); } catch (e) {}