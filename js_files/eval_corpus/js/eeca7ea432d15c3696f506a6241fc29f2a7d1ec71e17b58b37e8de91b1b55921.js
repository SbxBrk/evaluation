
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.8906133537086293,-815.2191952609965,0.3769634536796157,1.7976931348623157e+308];
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    const v6 = new Int8Array(12364);
FuzzerInjectionPoint(5);
    ([53896,2,16,536870887,2146392764,4294967297,-4294967295]).concat(...[-65535,-14,9223372036854775807,65535,4096,8], ...v6);
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v2, "b", { configurable: true, enumerable: true, set: f3 });
FuzzerInjectionPoint(9);
v2.b = v0;
FuzzerInjectionPoint(10);