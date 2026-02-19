
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = [];
FuzzerInjectionPoint(4);
v1.ignorePunctuation = v1;
FuzzerInjectionPoint(5);
("R1").localeCompare("symbol", "symbol", v1);
FuzzerInjectionPoint(6);
class C5 {

}
FuzzerInjectionPoint(8);
C5.next = f0;
FuzzerInjectionPoint(9);
function f6() {
FuzzerInjectionPoint(10);
    return C5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(f6, Symbol.iterator, { value: f6 });
FuzzerInjectionPoint(13);
try { new Uint32Array(f6); } catch (e) {}