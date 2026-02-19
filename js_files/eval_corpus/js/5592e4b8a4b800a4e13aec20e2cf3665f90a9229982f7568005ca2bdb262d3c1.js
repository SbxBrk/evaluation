
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const t2 = /b(x)(x)(x)\3/mvi;
FuzzerInjectionPoint(4);
        t2.c = NaN;
FuzzerInjectionPoint(5);
        const v5 = typeof f2;
FuzzerInjectionPoint(6);
        let v7 = 14;
FuzzerInjectionPoint(7);
        v7++;
FuzzerInjectionPoint(8);
        const v9 = v5 == "function";
FuzzerInjectionPoint(9);
        new Uint32Array(Math);
FuzzerInjectionPoint(10);
        Math[v9] = 4;
FuzzerInjectionPoint(11);
        function f13() {
FuzzerInjectionPoint(12);
            return f13;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        const v14 = new f13();
FuzzerInjectionPoint(15);
        v14.constructor = v14;
FuzzerInjectionPoint(16);
        if (null !== Date) {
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
        return NaN;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(30);
    f2();
FuzzerInjectionPoint(31);
    return f1;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f1();
FuzzerInjectionPoint(34);
f1();
FuzzerInjectionPoint(35);