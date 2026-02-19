
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new F1();
FuzzerInjectionPoint(5);
const v5 = [v3,{ maxByteLength: 0 }];
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    return f7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
JSON.parse(JSON.stringify(v5), f7);
FuzzerInjectionPoint(10);