
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
new C1();
FuzzerInjectionPoint(4);
[90.38772463432883,-3.0,5.968903574409827];
FuzzerInjectionPoint(5);
[4.0,114.42049698367782,1000000000.0,391.33596675481635,0.837527870789409];
FuzzerInjectionPoint(6);
[2.1504312134161356,1.09162273130279,-1000000.0];
FuzzerInjectionPoint(7);
function F6(a8, a9, a10) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    this.e = C1;
FuzzerInjectionPoint(10);
    this.g = 1.027067208383031e+308;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F6();
FuzzerInjectionPoint(13);
function f12() {
FuzzerInjectionPoint(14);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(15);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(16);
        v14 != v14;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f12();
FuzzerInjectionPoint(20);
f12();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(22);
f12();