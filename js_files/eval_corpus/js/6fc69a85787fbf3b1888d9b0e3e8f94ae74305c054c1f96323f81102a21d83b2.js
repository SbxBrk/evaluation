
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1007;
FuzzerInjectionPoint(2);
new Int32Array();
FuzzerInjectionPoint(3);
new Float32Array();
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    let v8 = 0;
FuzzerInjectionPoint(6);
    for (let i = 0; i < 10; i++) {
FuzzerInjectionPoint(7);
        !6;
FuzzerInjectionPoint(8);
        v8++;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    [536870912,4];
FuzzerInjectionPoint(11);
    for (let v16 = 0; v16 < 25; v16++) {
FuzzerInjectionPoint(12);
        v0 = v16;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f7();
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);
f7();
FuzzerInjectionPoint(18);