
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
new C0();
FuzzerInjectionPoint(4);
[4,6,-1073741824,1,14636,7,-47175,65537,1587946136,268435440];
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    a5--;
FuzzerInjectionPoint(7);
    a6 | a6;
FuzzerInjectionPoint(8);
    const v12 = ("function").slice("function");
FuzzerInjectionPoint(9);
    v12.name;
FuzzerInjectionPoint(10);
    const v15 = 4294967297 >>> v12;
FuzzerInjectionPoint(11);
    let v16;
FuzzerInjectionPoint(12);
    try { v16 = v12("xvnXh", v15); } catch (e) {}
FuzzerInjectionPoint(13);
    v16 ?? v16;
FuzzerInjectionPoint(14);
    const v18 = v12[2];
FuzzerInjectionPoint(15);
    v18 == v18;
FuzzerInjectionPoint(16);
    const t14 = 128;
FuzzerInjectionPoint(17);
    t14[4] = "xvnXh";
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v22 = new Uint8Array(255);
FuzzerInjectionPoint(20);
v22.find(f4);