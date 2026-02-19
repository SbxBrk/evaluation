
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1e-15;
FuzzerInjectionPoint(2);
-22823;
FuzzerInjectionPoint(3);
const v6 = new Set();
FuzzerInjectionPoint(4);
try { v6.symmetricDifference(); } catch (e) {}
FuzzerInjectionPoint(5);
function f12(a13) {
FuzzerInjectionPoint(6);
    const v16 = {

        [255](a15) {
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v16[255] = v16;
FuzzerInjectionPoint(11);
    const v18 = new Int8Array(255, 255);
FuzzerInjectionPoint(12);
    for (let i = 0; i < 10; i++) {
FuzzerInjectionPoint(13);
        v18.join(a13);
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f12;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v22 = Reflect.construct(f12, [902141.3593814913]);
FuzzerInjectionPoint(18);
v22[Reflect];
FuzzerInjectionPoint(19);
const v24 = f12(f12, 902141.3593814913, 3.0);
FuzzerInjectionPoint(20);
function f25(a26, a27) {
FuzzerInjectionPoint(21);
    const v30 = constructor().Float16Array;
FuzzerInjectionPoint(22);
    try { v30(); } catch (e) {}
FuzzerInjectionPoint(23);
    const v32 = [-5.3328991124504875e+305,1.1438510951056284e+308,1.7976931348623157e+308,-1000000.0,-1.834347376665825,629.2680033058446,-2.2250738585072014e-308,4.761415468154258,-994198.1406828042];
FuzzerInjectionPoint(24);
    class C33 {

    }
FuzzerInjectionPoint(26);
    new C33();
FuzzerInjectionPoint(27);
    for (let v35 = 0; v35 < 5; v35++) {
FuzzerInjectionPoint(28);
        const v37 = "p" ^ v35;
FuzzerInjectionPoint(29);
        !v37;
FuzzerInjectionPoint(30);
        constructor[v37] = v35;
FuzzerInjectionPoint(31);
        const v41 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(32);
        v41[6] = v41;
FuzzerInjectionPoint(33);
        v41.concat(...v32, ...v32, ...v41);
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f25(v22);
FuzzerInjectionPoint(37);
const v44 = f25();
FuzzerInjectionPoint(38);
v44 ?? v44;
FuzzerInjectionPoint(39);
f25 ?? f25;
FuzzerInjectionPoint(40);
%OptimizeFunctionOnNextCall(f25);
FuzzerInjectionPoint(41);
const v47 = f25();
FuzzerInjectionPoint(42);
v0 = 902141.3593814913;
FuzzerInjectionPoint(43);
Object.defineProperty(v6, v44, { configurable: true, enumerable: true, set: v24 });
FuzzerInjectionPoint(44);
v6[8] **= 3.0;
FuzzerInjectionPoint(45);
v47 - Set;