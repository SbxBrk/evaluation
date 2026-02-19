
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a2.__proto__ = a2;
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C4 extends Date {

}
FuzzerInjectionPoint(7);
const v5 = [0.6102890306705746,351976.2203841482,-9.0623651189126,1e-15,-Infinity,-1e-15,-1.7540290060499027e+308,-1e-15,311.2098915692834,-0.0];
FuzzerInjectionPoint(8);
v5[Symbol.replace] = f0;
FuzzerInjectionPoint(9);
const v8 = {};
FuzzerInjectionPoint(10);
v8.setPrototypeOf = C4;
FuzzerInjectionPoint(11);
const v10 = new Proxy(C4, v8);
FuzzerInjectionPoint(12);
try { ("127").replaceAll(v5, v10); } catch (e) {}