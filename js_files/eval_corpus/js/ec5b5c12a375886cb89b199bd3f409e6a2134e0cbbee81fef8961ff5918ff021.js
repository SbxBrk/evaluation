
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-351591.6892507218,-1.2409469098118304,0.7585661729171088,-1.6366062397646918e+308,0.753159120035782,0.8915258653760982,4.0,4.977288032616032,-0.0];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    function f5(a6, a7) {
FuzzerInjectionPoint(7);
        function f8() {
FuzzerInjectionPoint(8);
            this.console.profile();
FuzzerInjectionPoint(9);
            return a6;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f8();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f5;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f13(a14) {
FuzzerInjectionPoint(16);
    return a14;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
Object.defineProperty(f1, Symbol.species, { get: f4, set: f13 });
FuzzerInjectionPoint(19);
v0.constructor = f1;
FuzzerInjectionPoint(20);
v0.concat(f1, f4);
FuzzerInjectionPoint(21);