
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {

    return 8;

}

function f4(a5, a6, a7) {

    function f10() {

        return f10;

    }

    [,8,[Map]];

    new f4(f2, ...a7, f4);

    const v14 = [1e-15,562.309261146313,864.3604778917506,-1.9228435914876396,-2.4043499449922656,-678.1493094769717,-635.0804687050013,NaN,-Infinity];

    function f15() {

        a7 += v14;

        const t11 = "p";

        t11[f10] |= -3490;

        return v14;

    }

    class C17 extends f15 {

    }

    return f2;

}

new Worker(f4, { type: "function" });