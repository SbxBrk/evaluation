
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /\xe2\x81\xa3/mdvgy;
FuzzerInjectionPoint(2);
const v4 = [6.747244816040709,0.0];
FuzzerInjectionPoint(3);
v4[1292] = v2;
FuzzerInjectionPoint(4);
v4.fill(-3.0);
FuzzerInjectionPoint(5);
v4.push(383);
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    return f7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v4, 1310, { get: f7 });
FuzzerInjectionPoint(10);
const v8 = new Int32Array(v4);
FuzzerInjectionPoint(11);
v8.toSorted();
FuzzerInjectionPoint(12);