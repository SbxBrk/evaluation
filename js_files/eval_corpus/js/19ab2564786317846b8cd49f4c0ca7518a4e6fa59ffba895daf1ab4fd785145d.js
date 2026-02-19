
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [11,-46062,11,8402];
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        let v4 = v2[v3];
FuzzerInjectionPoint(5);
        v4++;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v7 = Array();
FuzzerInjectionPoint(10);
v7[40] = v7;
FuzzerInjectionPoint(11);
({ __proto__: v7 }).join(710719291);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
const v12 = f1();
FuzzerInjectionPoint(16);
function f13() {
FuzzerInjectionPoint(17);
    const v15 = ([4,-61572,9,1957989437,1073741824,128,-2]).pop;
FuzzerInjectionPoint(18);
    try { v15(); } catch (e) {}
FuzzerInjectionPoint(19);
    return v12;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f13();
FuzzerInjectionPoint(22);
f13();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(24);
f13();
FuzzerInjectionPoint(25);