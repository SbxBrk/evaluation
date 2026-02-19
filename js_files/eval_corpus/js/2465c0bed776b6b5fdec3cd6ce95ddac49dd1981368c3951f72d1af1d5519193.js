
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\xe2\x81\xa3/mdvgy;
FuzzerInjectionPoint(2);
const v3 = [6.747244816040709,0.0];
FuzzerInjectionPoint(3);
v3[1292] = v0;
FuzzerInjectionPoint(4);
v3.reverse().push(383);
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    return 1000.0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v3, 1310, { get: f6 });
FuzzerInjectionPoint(9);
const v8 = new Int16Array(v3);
FuzzerInjectionPoint(10);
v8.toSorted();
FuzzerInjectionPoint(11);