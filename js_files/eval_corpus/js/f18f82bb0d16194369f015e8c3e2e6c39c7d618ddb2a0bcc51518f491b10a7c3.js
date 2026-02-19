
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    function f4(a5) {
FuzzerInjectionPoint(4);
        return v1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v8 = new Int8Array(12364);
FuzzerInjectionPoint(7);
    ([53896,2,16,536870887,2146392764,4294967297,-4294967295]).concat(...[-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974], ...v8);
FuzzerInjectionPoint(8);
    f4 * 23588;
FuzzerInjectionPoint(9);
    return 23588;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(v1, "b", { configurable: true, enumerable: true, set: f2 });
FuzzerInjectionPoint(12);
v1.b = v1;
FuzzerInjectionPoint(13);