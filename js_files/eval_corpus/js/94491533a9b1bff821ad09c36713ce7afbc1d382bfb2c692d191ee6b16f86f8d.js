
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v3 = /b(x)(x)(x)\3/mvi;
FuzzerInjectionPoint(4);
        v3.c = v3;
FuzzerInjectionPoint(5);
        const v4 = typeof f1;
FuzzerInjectionPoint(6);
        let v6 = 0;
FuzzerInjectionPoint(7);
        v6++;
FuzzerInjectionPoint(8);
        const v8 = v4 === "function";
FuzzerInjectionPoint(9);
        new Uint32Array(Math, v6, v6);
FuzzerInjectionPoint(10);
        Math[v8] = 4;
FuzzerInjectionPoint(11);
        function f12() {
FuzzerInjectionPoint(12);
            return f12;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        const v13 = new f12();
FuzzerInjectionPoint(15);
        v13.constructor();
FuzzerInjectionPoint(16);
        if (null === Date) {
FuzzerInjectionPoint(17);
            let v18 = 6;
FuzzerInjectionPoint(18);
            const v19 = v18++;
FuzzerInjectionPoint(19);
            let v20 = undefined;
FuzzerInjectionPoint(20);
            const v21 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(21);
            let v22 = -4294967295;
FuzzerInjectionPoint(22);
            [v20,v22] = v21;
FuzzerInjectionPoint(23);
            constructor(constructor, [v19,v19,v19], constructor).Intl;
FuzzerInjectionPoint(24);
            new Int16Array(v18);
FuzzerInjectionPoint(25);
            const v29 = {};
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        return v8;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(30);
    return f1();
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f0();
FuzzerInjectionPoint(33);
f0();
FuzzerInjectionPoint(34);