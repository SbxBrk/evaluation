
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    4;

}
FuzzerInjectionPoint(4);
const v9 = {};
FuzzerInjectionPoint(5);
v9.c = v9;
FuzzerInjectionPoint(6);
const v12 = new Uint32Array();
FuzzerInjectionPoint(7);
let v14 = undefined;
FuzzerInjectionPoint(8);
v14 = v12;
FuzzerInjectionPoint(9);
class C15 {

}
FuzzerInjectionPoint(11);
C15.length;
FuzzerInjectionPoint(12);
async function f18(a19, a20, a21) {
FuzzerInjectionPoint(13);
    try { a19(); } catch (e) {}
FuzzerInjectionPoint(14);
    for (let v23 = 0; v23 < 32; v23++) {
FuzzerInjectionPoint(15);
        const t14 = "p";
FuzzerInjectionPoint(16);
        t14["p" + v23] = v23;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    await Date;
FuzzerInjectionPoint(19);
    return C15;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f18("undefined", 0, Uint32Array);
FuzzerInjectionPoint(22);
[512,9];
FuzzerInjectionPoint(23);
function f30(a31, a32) {
FuzzerInjectionPoint(24);
    a31[4];
FuzzerInjectionPoint(25);
    const v34 = {};
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
function f35(a36, a37) {
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v39 = new Uint8Array(255);
FuzzerInjectionPoint(30);
v39.find(f35);
FuzzerInjectionPoint(31);
class C41 {

}