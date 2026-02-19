
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array();
FuzzerInjectionPoint(2);
new Float32Array();
FuzzerInjectionPoint(3);
new Float64Array();
FuzzerInjectionPoint(4);
let v9 = 0.6605149937330983;
FuzzerInjectionPoint(5);
v9--;
FuzzerInjectionPoint(6);
class C11 {

}
FuzzerInjectionPoint(8);
function f12() {
FuzzerInjectionPoint(9);
    let v14 = undefined;
FuzzerInjectionPoint(10);
    v9 + v9;
FuzzerInjectionPoint(11);
    undefined ?? undefined;
FuzzerInjectionPoint(12);
    v9 >>> v9;
FuzzerInjectionPoint(13);
    const v18 = v9 ?? v9;
FuzzerInjectionPoint(14);
    v18 ?? v18;
FuzzerInjectionPoint(15);
    v14 = v9;
FuzzerInjectionPoint(16);
    +("async").length;
FuzzerInjectionPoint(17);
    class C23 {

    }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f12.arguments = f12;
FuzzerInjectionPoint(21);
-f12();
FuzzerInjectionPoint(22);
f12();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(24);
f12();