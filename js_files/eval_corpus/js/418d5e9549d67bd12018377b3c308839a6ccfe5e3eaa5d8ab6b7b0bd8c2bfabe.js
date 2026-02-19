
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v5 = %WasmStruct();
FuzzerInjectionPoint(5);
    const t4 = 9;
FuzzerInjectionPoint(6);
    t4[v5] = 852;
FuzzerInjectionPoint(7);
    return f4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
C3.constructor = f4;
FuzzerInjectionPoint(10);
const v6 = C3.constructor;
FuzzerInjectionPoint(11);
try { v6(); } catch (e) {}
FuzzerInjectionPoint(12);
const v8 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(13);
const v9 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(14);
v9[Symbol.isConcatSpreadable] = "test";
FuzzerInjectionPoint(15);
v8.concat(v9);