
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    const v7 = { __proto__: a4, e: a4 };
FuzzerInjectionPoint(5);
    return a6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f9(a10) {
FuzzerInjectionPoint(8);
    function f11() {
FuzzerInjectionPoint(9);
        const t8 = 122;
FuzzerInjectionPoint(10);
        t8[109] = 122;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f9 & f9;
FuzzerInjectionPoint(13);
    const v19 = {

        o(a15) {
FuzzerInjectionPoint(15);
            this.d ||= a10;
FuzzerInjectionPoint(16);
            this.d;
FuzzerInjectionPoint(17);
            const v18 = {};
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    return v19;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v20 = f9(-14n);
FuzzerInjectionPoint(23);
const v21 = f9(f0);
FuzzerInjectionPoint(24);
const v22 = f9(536870887n);
FuzzerInjectionPoint(25);
[v21];
FuzzerInjectionPoint(26);
const v25 = [];
FuzzerInjectionPoint(27);
const v26 = [v21,v25];
FuzzerInjectionPoint(28);
function f27() {
FuzzerInjectionPoint(29);
    const v28 = [536870912,4];
FuzzerInjectionPoint(30);
    function f29() {
FuzzerInjectionPoint(31);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(32);
            gc();
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        return f29;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    function f33() {
FuzzerInjectionPoint(37);
        return f33;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    const v34 = v28.flat();
FuzzerInjectionPoint(40);
    v20.e = v34;
FuzzerInjectionPoint(41);
    try {
FuzzerInjectionPoint(42);
        f33();
FuzzerInjectionPoint(43);
        v22.d = f0;
FuzzerInjectionPoint(44);
        v21[v20] &= v26[1];
FuzzerInjectionPoint(45);
        Object.defineProperty(v22, 268435439, { configurable: true, enumerable: true, get: f33 });
FuzzerInjectionPoint(46);
        new Int16Array(5);
FuzzerInjectionPoint(47);
        new Int32Array(256);
FuzzerInjectionPoint(48);
        new Uint8ClampedArray(2893);
FuzzerInjectionPoint(49);
    } catch(e46) {
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    v34[1];
FuzzerInjectionPoint(52);
    let v48 = 0;
FuzzerInjectionPoint(53);
    const v49 = v48 !== v48;
FuzzerInjectionPoint(54);
    const v50 = !v49;
FuzzerInjectionPoint(55);
    const v51 = v50 || v50;
FuzzerInjectionPoint(56);
    const v54 = [1000000000.0,4.0,2.220446049250313e-16,1.0,5.0,0.10456367732489691,0.23993279567749504];
FuzzerInjectionPoint(57);
    function f56() {
FuzzerInjectionPoint(58);
        function f57(a58) {
FuzzerInjectionPoint(59);
            return f57;
FuzzerInjectionPoint(60);
        }
FuzzerInjectionPoint(61);
        const v60 = ("-4294967295")["trimLeft"](v21, v25, v51);
FuzzerInjectionPoint(62);
        Math.cbrt(2147483649);
FuzzerInjectionPoint(63);
        const v67 = !-268435456;
FuzzerInjectionPoint(64);
        +-268435456;
FuzzerInjectionPoint(65);
        Math.sin(2147483649);
FuzzerInjectionPoint(66);
        2147483649 << v67;
FuzzerInjectionPoint(67);
        Math.trunc(v60);
FuzzerInjectionPoint(68);
        ("toString").normalize();
FuzzerInjectionPoint(69);
        const v74 = v48--;
FuzzerInjectionPoint(70);
        function f76() {
FuzzerInjectionPoint(71);
        }
FuzzerInjectionPoint(72);
        f76();
FuzzerInjectionPoint(73);
        const v79 = Symbol.iterator;
FuzzerInjectionPoint(74);
        const v80 = v25[v79];
FuzzerInjectionPoint(75);
        const v82 = [v25,v79,-2.2250738585072014e-308,v80,v25 << v80];
FuzzerInjectionPoint(76);
        [353945.0353958169,"n",__proto__,[v74,v54,v82,v82],v82];
FuzzerInjectionPoint(77);
        function f85(a86, a87, a88) {
FuzzerInjectionPoint(78);
        }
FuzzerInjectionPoint(79);
        return f85("toString", f56, v48);
FuzzerInjectionPoint(80);
    }
FuzzerInjectionPoint(81);
    v49 && v49;
FuzzerInjectionPoint(82);
    v28 ?? v28;
FuzzerInjectionPoint(83);
    return v51;
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
f27();
FuzzerInjectionPoint(86);
f27();
FuzzerInjectionPoint(87);
%OptimizeMaglevOnNextCall(f27);
FuzzerInjectionPoint(88);
f27();