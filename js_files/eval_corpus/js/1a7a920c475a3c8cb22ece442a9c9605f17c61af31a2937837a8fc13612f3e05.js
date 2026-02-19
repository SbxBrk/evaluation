
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4294967296,-6,-721977583,-7,-1027228765,1245818813];
FuzzerInjectionPoint(2);
const v3 = String.fromCodePoint(1024);
FuzzerInjectionPoint(3);
const v5 = Array(1024);
FuzzerInjectionPoint(4);
v5[864] = v0;
FuzzerInjectionPoint(5);
v5.push(v3);
FuzzerInjectionPoint(6);
v5[512] = v3;
FuzzerInjectionPoint(7);
const v8 = JSON.stringify(v5);
FuzzerInjectionPoint(8);
function F9(a11, a12) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    v8.normalize("NFKD");
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F9();
FuzzerInjectionPoint(13);