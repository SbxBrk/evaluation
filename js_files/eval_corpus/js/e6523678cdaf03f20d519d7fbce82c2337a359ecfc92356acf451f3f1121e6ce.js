
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v3 = Date.constructor;
FuzzerInjectionPoint(4);
    (v3 = Date)["getMinutes"]();
FuzzerInjectionPoint(5);
    return v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v0.valueOf = f1;
FuzzerInjectionPoint(8);
try { (4294967296).toPrecision(v0); } catch (e) {}
FuzzerInjectionPoint(9);