
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v5 = { c: f0, d: f0 };
FuzzerInjectionPoint(4);
new f0();
FuzzerInjectionPoint(5);
let v9 = -2.0;
FuzzerInjectionPoint(6);
const v12 = [5.0,"E",452.96854561415444,452.96854561415444];
FuzzerInjectionPoint(7);
const v14 = [v12,["E"],"at",-999.4980664870643];
FuzzerInjectionPoint(8);
function f15() {
FuzzerInjectionPoint(9);
    return v12;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f16() {
FuzzerInjectionPoint(12);
    const v17 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(13);
    v17.forEach;
FuzzerInjectionPoint(14);
    v9 || ~0;
FuzzerInjectionPoint(15);
    0 | v9;
FuzzerInjectionPoint(16);
    Math.round(-47357);
FuzzerInjectionPoint(17);
    -47357 >>> -47357;
FuzzerInjectionPoint(18);
    ++v9;
FuzzerInjectionPoint(19);
    v9++;
FuzzerInjectionPoint(20);
    let v29;
FuzzerInjectionPoint(21);
    try {
FuzzerInjectionPoint(22);
    const t0 = "E";
FuzzerInjectionPoint(23);
    v29 = t0();
FuzzerInjectionPoint(24);
    } catch (e) {}
FuzzerInjectionPoint(25);
    v14[v9];
FuzzerInjectionPoint(26);
    v17[6];
FuzzerInjectionPoint(27);
    -Infinity;
FuzzerInjectionPoint(28);
    return v29;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f16();
FuzzerInjectionPoint(31);
f16();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(33);
f16();
FuzzerInjectionPoint(34);