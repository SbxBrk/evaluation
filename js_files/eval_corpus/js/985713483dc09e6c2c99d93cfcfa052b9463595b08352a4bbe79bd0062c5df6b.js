
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -5;
FuzzerInjectionPoint(2);
[1103459413,7n,-48078n,7n];
FuzzerInjectionPoint(3);
const v11 = [[7n]];
FuzzerInjectionPoint(4);
class C15 {

    d;

    #f;

    static d = v11;

    static #b = "o";

    a;

    h;

}
FuzzerInjectionPoint(12);
new C15();
FuzzerInjectionPoint(13);
let v17 = undefined;
FuzzerInjectionPoint(14);
let v19 = { e: C15 };
FuzzerInjectionPoint(15);
"symbol" | "symbol";
FuzzerInjectionPoint(16);
let v24 = !"symbol";
FuzzerInjectionPoint(17);
Math.ceil("symbol");
FuzzerInjectionPoint(18);
function F26() {
FuzzerInjectionPoint(19);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
let v28 = new F26();
FuzzerInjectionPoint(22);
const v30 = [1024];
FuzzerInjectionPoint(23);
v11.length = 2754241904;
FuzzerInjectionPoint(24);
[v19,v24,v17] = "q";
FuzzerInjectionPoint(25);
v1--;
FuzzerInjectionPoint(26);
new Array(14);
FuzzerInjectionPoint(27);
function f36(a37, a38) {
FuzzerInjectionPoint(28);
    return 4096;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
function f39() {
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v41 = ("Mu").blink();
FuzzerInjectionPoint(33);
function f42() {
FuzzerInjectionPoint(34);
    return {};
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
let v44 = f42();
FuzzerInjectionPoint(37);
Object.defineProperty(v44, "toString", { writable: true, configurable: true, enumerable: true, value: f36 });
FuzzerInjectionPoint(38);
try { v44(); } catch (e) {}
FuzzerInjectionPoint(39);
function f47() {
FuzzerInjectionPoint(40);
    for (let v48 = 0; v48 < 5; v48++) {
FuzzerInjectionPoint(41);
        v48 * v48;
FuzzerInjectionPoint(42);
        const v50 = v48 - v48;
FuzzerInjectionPoint(43);
        v50 - v50;
FuzzerInjectionPoint(44);
        const v52 = v41[v48];
FuzzerInjectionPoint(45);
        v44--;
FuzzerInjectionPoint(46);
        const v54 = [v52];
FuzzerInjectionPoint(47);
        v54.push(v30);
FuzzerInjectionPoint(48);
        v28++;
FuzzerInjectionPoint(49);
        v54[0];
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(52);
    const v61 = new Uint8ClampedArray();
FuzzerInjectionPoint(53);
    v61[2];
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
f47();
FuzzerInjectionPoint(56);
f47();
FuzzerInjectionPoint(57);
%OptimizeMaglevOnNextCall(f47);
FuzzerInjectionPoint(58);
f47();