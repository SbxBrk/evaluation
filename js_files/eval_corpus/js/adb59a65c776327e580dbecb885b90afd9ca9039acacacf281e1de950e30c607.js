
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /foo[z]*/mvsgi;
FuzzerInjectionPoint(2);
v1.toJSON = 1e-15;
FuzzerInjectionPoint(3);
function F3() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = new F3();
FuzzerInjectionPoint(7);
v5.toJSON = 0;
FuzzerInjectionPoint(8);
const v7 = [v5,{ b: v1 }];
FuzzerInjectionPoint(9);
function f9() {
FuzzerInjectionPoint(10);
    return v5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
JSON.parse(JSON.stringify(v7), f9);
FuzzerInjectionPoint(13);