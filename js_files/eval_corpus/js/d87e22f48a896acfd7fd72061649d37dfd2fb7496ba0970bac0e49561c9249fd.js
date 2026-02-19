
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /\xe2\x81\xa3/mdvgy;
FuzzerInjectionPoint(2);
const v3 = [6.747244816040709,0.0];
FuzzerInjectionPoint(3);
v3[1292] = v1;
FuzzerInjectionPoint(4);
v3.fill(-3.0);
FuzzerInjectionPoint(5);
v3.push(383);
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    return v1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v3, 1310, { get: f6 });
FuzzerInjectionPoint(10);
const v8 = new Int16Array(v3);
FuzzerInjectionPoint(11);
v8.toSorted();
FuzzerInjectionPoint(12);