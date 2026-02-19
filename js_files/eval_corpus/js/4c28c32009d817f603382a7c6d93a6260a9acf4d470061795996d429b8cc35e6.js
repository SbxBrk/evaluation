
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v3 = [0.6102890306705746,351976.2203841482,-9.0623651189126,1e-15,-Infinity,-1e-15,-1.7540290060499027e+308,-1e-15,311.2098915692834,-0.0];
FuzzerInjectionPoint(5);
const v4 = v2.__proto__;
FuzzerInjectionPoint(6);
try { v4.setDate(); } catch (e) {}
FuzzerInjectionPoint(7);
const v8 = new Proxy(v2, {});
FuzzerInjectionPoint(8);
try { ("127").replaceAll(v3, v8); } catch (e) {}