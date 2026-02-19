
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2.0,1e-15,-6.094623345858478,1000000000.0,2.0,-1.7976931348623157e+308,1.7976931348623157e+308,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return (64).toFixed(64);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v1, Symbol.toPrimitive, { value: f2 });
FuzzerInjectionPoint(6);
class C6 {

    [v1];

}