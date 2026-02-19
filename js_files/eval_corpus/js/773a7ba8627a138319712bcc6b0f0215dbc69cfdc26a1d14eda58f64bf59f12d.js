
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return /(()l(?:a?)?)/udsg;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
BigUint64Array[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(5);
this.console.time(BigUint64Array);
FuzzerInjectionPoint(6);